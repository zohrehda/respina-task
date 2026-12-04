from django.db import models

# Create your models here.

class Customer(models.Model):
    first_name = models.CharField(max_length=255)
    last_name = models.CharField(max_length=255)
    email = models.EmailField(unique=True)
    mobile = models.CharField(max_length=11, unique=True)
    # services = models.ManyToManyField(
    #     'services.Service',
    #     related_name='customers',
    #     blank=True
    # )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name

class Service(models.Model):
    class ServiceType(models.TextChoices):
        VPS = "vps", "VPS"
        CLOUD_SERVER = "cloud_server", "Cloud Server"

    class Status(models.TextChoices):
        ACTIVE = "active", "Active"
        SUSPENDED = "suspended", "Suspended"

    customer = models.ForeignKey(
        Customer,
        on_delete=models.PROTECT,
        related_name="services"
    )
    name = models.CharField(max_length=255)
    type = models.CharField(max_length=50, choices=ServiceType.choices)
    status = models.CharField(max_length=20, choices=Status.choices)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["customer", "name"],
                name="unique_customer_service_type"
            )
        ]
    