from rest_framework import permissions

class IsStadiumAdmin(permissions.BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and (request.user.role == 'STADIUM_ADMIN' or request.user.role == 'SUPER_ADMIN')

class IsStadiumOwner(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        # Checks if the stadium belongs to the user
        if hasattr(obj, 'owner'):
            return obj.owner == request.user
        if hasattr(obj, 'stadium'):
            return obj.stadium.owner == request.user
        return False
