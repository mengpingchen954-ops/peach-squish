# 桃气捏捏

[直接试玩](https://mengpingchen954-ops.github.io/peach-squish/)

轻点只会让水果凹下再弹起。用力按到脆壳裂开，继续加力，果浆和爆珠才会从指下的破口喷出。鼠标、键盘和没有压感的触屏用按住时长模拟力度，按住约三分之一秒开始破壳，约半秒后可挤出果浆。按住滑动可以沿途剥壳。

去壳后或开启「只捏软芯」时，可按住挤破爆珠、双指拉开果肉。拖动果肉可以粘起散落的脆皮，反复揉捏会把碎片揉进软芯。重新捏或切换水果会清掉碎片、补满爆珠。调高黏度可以让揉过的痕迹保留更久。

键盘操作时先聚焦水果，按住空格，再用方向键拖动。对照视频由浏览器从本机选择并播放，不会上传。

## 本地运行

使用支持 WebGL 的浏览器打开 index.html，保持 three.min.js 和 assets 文件夹在同一目录。右上角的设置可调节黏度、切换软芯或打开对照视频。无需安装包或服务器。

Three.js 许可见 THREE-LICENSE.txt。水果缩略图来自游戏内模型，果名使用 Noto Serif SC 字体子集，许可见 assets/OFL.txt。

## 发布

推送到 main 后，GitHub Actions 将 index.html、three.min.js、THREE-LICENSE.txt 和 assets 复制到 dist 并部署至 Pages。
