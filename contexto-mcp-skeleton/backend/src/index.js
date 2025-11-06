const fastify = require('fastify');

function start(port = process.env.PORT || 4000) {
  const app = fastify();

  app.get('/', async () => {
    return { status: 'Contexto MCP backend placeholder' };
  });

  return app.listen({ port, host: '0.0.0.0' }).then(() => {
    console.log(`Contexto backend placeholder running on port ${port}`);
    return app;
  });
}

module.exports = { start };
