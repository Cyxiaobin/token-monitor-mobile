# Token Monitor 移动看板

连接电脑端 Token Monitor（Host hub on this device）的手机网页看板。

手机浏览器打开 GitHub Pages 地址即可使用。首次打开在设置里填入电脑 App 显示的
Hub 地址（如 `http://192.168.x.x:17321`）和密钥（Host 模式生成的 Secret）。

数据通过 `Authorization: Bearer` 请求头发送，密钥仅保存在手机本地。

> 自检预览：在网址后加 `?mock=1` 可用示例数据查看界面。
