from django.shortcuts import render

# Create your views here.
from rest_framework import mixins, viewsets
from .models import Customer ,Service
from .serializers import CustomerSerializer,ServiceSerializer ,ServiceStatusSerializer
from .pagination import CustomerPagination
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework import status

class CustomerViewSet(
    mixins.CreateModelMixin,
    mixins.ListModelMixin,
    mixins.RetrieveModelMixin,
    viewsets.GenericViewSet
):
    queryset = Customer.objects.all().order_by('-id')
    serializer_class = CustomerSerializer
    pagination_class = CustomerPagination
    
    @action(
    detail=True,
    methods=["get","post"],
    url_path="services"
  )
    def services(self, request, pk=None):
        customer = self.get_object()

        if request.method == "GET":

            services = customer.services.all().order_by("-id")

            page = self.paginate_queryset(services)

            if page is not None:
                serializer = ServiceSerializer(page, many=True)
                return self.get_paginated_response(serializer.data)

            serializer = ServiceSerializer(services, many=True)
            return Response(serializer.data)
        
        if request.method == "POST":
                serializer = ServiceSerializer(data=request.data)
                serializer.is_valid(raise_exception=True)
                
                serializer.save(customer=customer)
                
                return Response(
                            serializer.data,
                            status=status.HTTP_201_CREATED
                        )
    

class ServiceViewSet(viewsets.GenericViewSet):
    queryset = Service.objects.all()
    serializer_class = ServiceStatusSerializer

    def partial_update(self, request, *args, **kwargs):
        service = self.get_object()

        serializer = self.get_serializer(
            service,
            data=request.data,
            partial=True
        )

        serializer.is_valid(raise_exception=True)
        serializer.save()

        return Response(serializer.data, status=status.HTTP_200_OK)    
