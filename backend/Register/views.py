from django.shortcuts import render
from django.http import HttpResponse,JsonResponse
import json
from.models import RegisterForm ,FileUpload
from django.views.decorators.csrf import csrf_exempt


def showdata(request):
    return HttpResponse("<h1>welcome to the page</h1>")
@csrf_exempt
def registerdata(request):
    if request.method=='POST':
        data=json.loads(request.body.decode("utf-8"))
        firstname=data.get("firstname")
        lastname=data.get("lastname")
        email=data.get("email")
        password=data.get("password")
        confirmpassword=data.get("confirmpassword")
        registernumber=data.get("registernumber")
        phonenumber=data.get("phonenumber")
        address=data.get("address")
        RegisterForm.objects.create(
            firstname=firstname,
            lastname=lastname,
            email=email,
            password=password,
            confirmpassword=confirmpassword,
            registernumber=registernumber,
            phonenumber=phonenumber,
            address=address
        )
        return JsonResponse({"Message":"Registered Successfully"})
    return JsonResponse({"error":"Only post method is allow"})
@csrf_exempt
def login(request):
    if request.method=="POST":
         data=json.loads(request.body.decode("utf-8"))
         email=data.get("email")
         password=data.get("password")
         user=RegisterForm.objects.filter(email=email,password=password)
         if user:
             return JsonResponse({"Message":"Login successsfull"})
         else:
             return JsonResponse({"Error":"Invalid Email/Password"})
             
    
    return JsonResponse({"error":"Only post method is allow"})
@csrf_exempt
def file(request):
    if request.method=="POST":
        email=request.POST.get("email")
        queries=request.POST.get("queries")
        document=request.FILES.get("document")
        image=request.FILES.get("image")
        medialink=request.POST.get("medialink")
        FileUpload.objects.create(
            email=email,
            queries=queries,
            document=document,
            image=image,
            medialink=medialink

        )
        return JsonResponse({"Message":"file upload successsfull"})
    return JsonResponse({"error":"Only post method is allow"})
@csrf_exempt
def getalldata(request):
    if request.method=="GET":
        users=RegisterForm.objects.all()
        data=[]
    for user in users:
        data.append({
            "firstname":user.firstname,
            "lastname":user.lastname,
            "email":user.email,
            "password":user.password,               
            "confirmpassword":user.confirmpassword,
            "registernumber":user.registernumber,
            "phonenumber":user.phonenumber,
            "address":user.address
    
            })
        print(users)
        return JsonResponse({"data":data})

    return JsonResponse({"errors":"Get method"})
@csrf_exempt
def deletedata(request):
    if request.method=="DELETE":
         data=json.loads(request.body.decode("utf-8"))
         email=data.get("email")
         users=RegisterForm.objects.filter(email=email)
         if users.exists():
             users.delete()
             return JsonResponse({"Message":"Removed succesfully"})
         else:
             return JsonResponse({"error":"not found"})



    return JsonResponse({"error":"only delete method"})
@csrf_exempt
def updatedata(request):
    if request.method=="PUT":
        data=json.loads(request.body.decode("utf-8"))
        email=data.get("email")
        RegisterForm.objects.filter(email=email).update(
        firstname=data.get("firstname"),
        lastname=data.get("lastname"),
        password=data.get("password"),
        confirmpassword=data.get("confirmpassword"),
        registernumber=data.get("registernumber"),
        phonenumber=data.get("phonenumber"),
        address=data.get("address")

        )
        return JsonResponse({"Message":"updated successfully"})
        




    return JsonResponse({"error":"only put method"})

    