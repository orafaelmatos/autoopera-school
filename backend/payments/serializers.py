from rest_framework import serializers
from .models import Invoice, Payment
from users.serializers import UserSerializer

class PaymentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Payment
        fields = '__all__'

class InvoiceSerializer(serializers.ModelSerializer):
    payments = PaymentSerializer(many=True, read_only=True)
    student = UserSerializer(read_only=True)
    class Meta:
        model = Invoice
        fields = '__all__'
