# Dockerfile (for my-food-app Frontend)

# --- 阶段 1: "构建" 阶段 ---
FROM node:18-alpine AS builder
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm install --legacy-peer-deps
COPY public ./public
COPY src ./src
RUN npm run build

# --- 阶段 2: "服务" 阶段 ---
FROM nginx:1.25-alpine

# 将你 "构建" 好的静态文件复制过去
COPY --from=builder /app/build /usr/share/nginx/html

# (关键修复！) 复制我们自定义的 Nginx 配置文件
# (Critical Fix!) Copy our custom Nginx config file
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]