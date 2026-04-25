# 一键部署脚本（适用于 Ubuntu/Debian 服务器）
#
# 使用方法：
#   1. 上传整个项目到服务器，比如 /tmp/xie-classroom/
#   2. cd /tmp/xie-classroom && sudo bash deploy/install.sh your-domain.com

#!/bin/bash
set -e

DOMAIN=${1:-localhost}
WEBROOT=/var/www/xie-classroom

echo "===> 安装 Nginx..."
apt update && apt install -y nginx

echo "===> 复制网站文件到 $WEBROOT ..."
mkdir -p $WEBROOT
cp -r ./* $WEBROOT/
chown -R www-data:www-data $WEBROOT

echo "===> 配置 Nginx..."
sed "s/your-domain.com/$DOMAIN/g" deploy/nginx.conf > /etc/nginx/sites-available/xie-classroom
ln -sf /etc/nginx/sites-available/xie-classroom /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default

echo "===> 测试 Nginx 配置..."
nginx -t

echo "===> 重启 Nginx..."
systemctl restart nginx

echo ""
echo "✓ 部署完成！访问 http://$DOMAIN"
echo ""
echo "如需 HTTPS，运行："
echo "  sudo apt install certbot python3-certbot-nginx"
echo "  sudo certbot --nginx -d $DOMAIN"
