from django.urls import path
from .import views
urlpatterns=[
    path("register/",views.showdata),
    path("data/",views.registerdata),
    path("login/",views.login),
    path("filename/",views.file),
    path("get/",views.getalldata),
    path("del/",views.deletedata),
    path("upd/",views.updatedata)
]