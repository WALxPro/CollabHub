export default () => ({
  app: {
    nodeEnv: process.env.NODE_ENV,
    port: parseInt(process.env.PORT ?? '3000', 10),
  },

  database: {
    url: process.env.DATABASE_URL,
  },

  // jwt: {
  //   secret: process.env.JWT_SECRET,
  //   expiresIn: process.env.JWT_EXPIRES_IN,
  // },

  // refreshToken: {
  //   secret: process.env.REFRESH_TOKEN_SECRET,
  //   expiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN,
  // },
});