import json
import urllib.request

url = 'http://127.0.0.1:8000/api/auth/register/'
payload = {
    'username': 'apitestuser',
    'email': 'apitestuser@example.com',
    'password': 'password123',
    'confirm_password': 'password123'
}
data = json.dumps(payload).encode('utf-8')
req = urllib.request.Request(url, data=data, headers={'Content-Type': 'application/json'})
try:
    res = urllib.request.urlopen(req, timeout=10)
    print('STATUS', res.status)
    print(res.read().decode())
except Exception as e:
    import sys
    if hasattr(e, 'code'):
        print('HTTP', e.code)
        try:
            print(e.read().decode())
        except Exception:
            pass
    else:
        print('ERR', e)
        sys.exit(1)
