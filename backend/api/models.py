from django.db import models

class Transaction(models.Model):
    # Matches the CLI fields: date, amount, category, description
    date = models.DateField()
    amount = models.DecimalField(max_digits=12, decimal_places=2)
    category = models.CharField(max_length=50) # 'Income' or 'Expense'
    description = models.CharField(max_length=255)

    def __str__(self):
        return f"{self.date} - {self.category} - {self.amount}"
