from .celery import app


@app.task
def send_sms(phone):
    print('手机号：%s，发送成功' % phone)
    return True


@app.task
def create_user(mobile,username,password):
    # 一旦使用djagno中的东西  User   就一定要加那两句
    from user.models import User
    User.objects.create_user(mobile=mobile,username=username,password=password)
    return True