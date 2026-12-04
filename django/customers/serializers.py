from rest_framework import serializers
from .models import Customer,Service
from django.core.validators import RegexValidator 
from rest_framework.validators import UniqueTogetherValidator


class CustomerSerializer(serializers.ModelSerializer):

    class Meta:
        model = Customer
        fields = [
            'id',
            'first_name',
            'last_name',
            'mobile',
            'email',
            # 'services',
            'created_at',
            'updated_at',
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']
        
    mobile = serializers.CharField(
        validators=[
            RegexValidator(
                regex=r'^09[0-9]{9}$',
                message='Mobile must be valid'
            )
        ]
    )
               
class ServiceSerializer(serializers.ModelSerializer):

    class Meta:
        model = Service
        fields = [
            "id",
            "customer",
            "name",
            "type",
            "status",
            "created_at",
            "updated_at"
        ]
        read_only_fields = ["id", "customer", "created_at","updated_at"]
        # validators = [
        #     UniqueTogetherValidator(
        #         queryset=Service.objects.all(),
        #         fields=["customer", "name"],
        #         message="A service with this name and type already exists for this customer."
        #     )
        # ]
       
      
class ServiceStatusSerializer(serializers.ModelSerializer):
    class Meta:
        model = Service
        fields = ["id","status"] 
       