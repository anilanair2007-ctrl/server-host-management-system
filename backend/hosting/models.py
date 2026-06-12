from django.db import models

class Server(models.Model):
    STATUS_CHOICES = (
        ('Active', 'Active'),
        ('Inactive', 'Inactive'),
        ('Maintenance', 'Maintenance'),
    )

    hostname = models.CharField(max_length=100, blank=True, default='')
    ip_address = models.GenericIPAddressField(blank=True, null=True, default='0.0.0.0')
    operating_system = models.CharField(max_length=100, blank=True, default='')
    cpu = models.CharField(max_length=100, blank=True, default='')
    ram = models.CharField(max_length=100, blank=True, default='')
    storage = models.CharField(max_length=100, blank=True, default='')
    assigned_client = models.CharField(max_length=100, blank=True, default='')
    uptime = models.FloatField(default=0.0, blank=True, null=True)
    maintenance_description = models.TextField(blank=True, default='')

    maintenance_start = models.DateTimeField(null=True, blank=True)
    maintenance_end = models.DateTimeField(null=True, blank=True)

    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='Active')

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.hostname