

# 用户自己的配置，单独放到另一个py文件中
BANNER_COUNT=4

# 用户自己别的配置
# 上线后必须换成公网地址
# 后台基URL
BASE_URL = 'http://10.0.0.101:8080'
# 前台基URL
LUFFY_URL = 'http://10.0.0.101'
# 支付宝同步异步回调接口配置
# 后台post异步回调接口
NOTIFY_URL = BASE_URL + "/api/v1/order/success/"
# 前台同步回调接口，没有 / 结尾
RETURN_URL = LUFFY_URL + "/pay/success"
