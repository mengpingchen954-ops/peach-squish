# 桃气捏捏

[直接试玩](https://mengpingchen954-ops.github.io/peach-squish/)

轻点水果看它凹下再弹起。按住后沿表面滑动，可以剥开一小片脆壳。持续按住可以去掉整层壳。开启「只捏软芯」可直接揉拉果肉，触屏支持双指。调高黏度可以让揉过的痕迹保留更久。

键盘操作时先聚焦水果，按住空格，再用方向键拖动。对照视频由浏览器从本机选择并播放，不会上传。

## 本地运行

使用支持 WebGL 的浏览器打开 index.html，保持 three.min.js 和 assets 文件夹在同一目录。右上角的设置可调节黏度、切换软芯或打开对照视频。无需安装包或服务器。

Three.js 许可见 THREE-LICENSE.txt。水果缩略图来自游戏内模型，果名使用 Noto Serif SC 字体子集，许可见 assets/OFL.txt。

## 发布

推送到 main 后，GitHub Actions 将 index.html、three.min.js、THREE-LICENSE.txt 和 assets 复制到 dist 并部署至 Pages。
