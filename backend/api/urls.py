from django.urls import path
from .views import TransactionListCreate, TransactionSummary

urlpatterns = [
    path('transactions/', TransactionListCreate.as_view(), name='transaction-list-create'),
    path('transactions/summary/', TransactionSummary.as_view(), name='transaction-summary'),
]
