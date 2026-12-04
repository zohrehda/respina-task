from rest_framework.routers import DefaultRouter
from .views import CustomerViewSet , ServiceViewSet

router = DefaultRouter()
router.register('customers', CustomerViewSet, basename='customer')

router.register(
    "services",
    ServiceViewSet,
    basename="service"
)

urlpatterns = router.urls