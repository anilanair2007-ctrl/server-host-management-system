from rest_framework import serializers
from .models import Server


class ServerSerializer(serializers.ModelSerializer):
    hostname = serializers.CharField(required=True, allow_blank=False)
    ip_address = serializers.IPAddressField(required=False, allow_blank=True, allow_null=True)
    status = serializers.CharField(required=False, allow_blank=True)

    class Meta:
        model = Server
        fields = ['id', 'hostname', 'ip_address', 'status']

    def validate_status(self, value):
        if not value:
            return 'Active'

        normalized = value.strip().title()
        allowed = dict(Server.STATUS_CHOICES)

        if normalized not in allowed:
            raise serializers.ValidationError('Status must be one of: Active, Inactive, Maintenance.')

        return normalized
