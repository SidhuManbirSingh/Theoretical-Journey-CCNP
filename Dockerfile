# Stage 1: Build static Vite + React + TypeScript bundle
FROM node:22-alpine AS builder
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY index.html tsconfig.json vite.config.ts tailwind.config.js postcss.config.js ./
COPY CCNP_ENCOR_v8_Modules_1_29_Quizzes.md CCNP_ENCOR_v8_Checkpoint_and_Final_Exams.md ./
COPY src ./src
COPY data ./data
COPY ccnp_encor_v8_quiz_images ./ccnp_encor_v8_quiz_images
COPY ccnp_encor_v8_checkpoint_images ./ccnp_encor_v8_checkpoint_images

RUN npm run build

# Stage 2: Serve static bundle via Nginx
FROM nginx:1.27-alpine AS runner
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
