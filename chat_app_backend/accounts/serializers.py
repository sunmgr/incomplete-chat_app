from rest_framework import serializers
from django.contrib.auth.models import get_user_model


class UserSerializer(serializers.ModelSerializer):
    password= serializers.CharField(write_only=True)


    def create(self, validated_data):
        user = get_user_model().objects.create_user(
            email=validated_data['email'],
            password=validated_data['password'],
            frist_name=validated_data.get('frist_name', ''),
            last_name=validated_data.get('last_name', '')
        )
        return user

    class Meta:
        model = get_user_model()
        fields = ['id', 'email', 'frist_name', 'last_name', 'password']
        extra_kwargs = {'password': {'write_only': True}}