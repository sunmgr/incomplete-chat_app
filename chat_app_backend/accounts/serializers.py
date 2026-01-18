from rest_framework import serializers
from django.contrib.auth import get_user_model
from django.contrib.auth import authenticate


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



class LoginSerializer(serializers.Serializer):
            email = serializers.EmailField()
            password = serializers.CharField(max_length=255,write_only=True)
            id = serializers.CharField(max_length=15,read_only=True)
            def validate(self, data):
                    email = data.get('email',None)
                    password = data.get('password',None)
                    
                    if email is None:
                        raise serializers.ValidationError('An email address is required to log in.')
                    
                    if password is None:
                        raise serializers.ValidationError('A password is required to log in.')
                    
                    user = authenticate(email=email, password=password)

                    if user is None:
                        raise serializers.ValidationError('Invalid email or password.')

                    if not user.is_active:
                        raise serializers.ValidationError('This user has been deactivated.')
                    
                    return{
                            "email": user.email,
                            "id": user.id,
                        }