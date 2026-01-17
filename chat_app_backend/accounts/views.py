from rest_framework.decorators import api_view
from rest_framework.response import Response
from .serializers import UserSerializer


def register_user(request):
    serializer = UserSerializer(request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data,status=201)
    return Response(seralizer.errors,status=400)
