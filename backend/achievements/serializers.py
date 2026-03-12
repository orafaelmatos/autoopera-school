from rest_framework import serializers
from .models import Badge, StudentAchievement
from users.serializers import UserSerializer

class BadgeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Badge
        fields = '__all__'

class StudentAchievementSerializer(serializers.ModelSerializer):
    badge = BadgeSerializer(read_only=True)
    student = UserSerializer(read_only=True)
    class Meta:
        model = StudentAchievement
        fields = '__all__'
