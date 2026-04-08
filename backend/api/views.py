from rest_framework import generics
from rest_framework.views import APIView
from rest_framework.response import Response
from django.db.models import Sum
from .models import Transaction
from .serializers import TransactionSerializer

class TransactionListCreate(generics.ListCreateAPIView):
    queryset = Transaction.objects.all().order_by('-date')
    serializer_class = TransactionSerializer

class TransactionSummary(APIView):
    def get(self, request):
        start_date = request.query_params.get('start_date')
        end_date = request.query_params.get('end_date')

        queryset = Transaction.objects.all()
        if start_date and end_date:
            queryset = queryset.filter(date__range=[start_date, end_date]).order_by('date')
        else:
            queryset = queryset.order_by('date')

        transactions = TransactionSerializer(queryset, many=True).data

        total_income = queryset.filter(category='Income').aggregate(Sum('amount'))['amount__sum'] or 0
        total_expense_modern = queryset.filter(category='Expense').aggregate(Sum('amount'))['amount__sum'] or 0
        total_expense_legacy = queryset.filter(category='Expence').aggregate(Sum('amount'))['amount__sum'] or 0
        total_expense = total_expense_modern + total_expense_legacy

        return Response({
            'transactions': transactions,
            'summary': {
                'total_income': float(total_income),
                'total_expense': float(total_expense),
                'net_savings': float(total_income - total_expense)
            }
        })
