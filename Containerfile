# guys I am professional I use containers

FROM denoland/deno:latest

WORKDIR /app

ENV PATH="${PATH}:/root/.deno/bin"

COPY . .

CMD [ "deno", "run", "-A", "src/main.ts" ]
