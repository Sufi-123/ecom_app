import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
// Change the line below from * as session to this:
import session from 'express-session'; 

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  app.use(
    session({
      secret: 'my-super-secret-key-123456789', // Use a long string here
      resave: false,
      saveUninitialized: false,
      cookie: {
        httpOnly: true,
        secure: false, // Set to true if using HTTPS
        maxAge: 1000 * 60 * 60 * 24, // 1 day
      },
    }),
  );

  await app.listen(3000);
  console.log('---');
  console.log('🚀 Server ready at http://localhost:3000');
  console.log('🛡️  Admin Panel at http://localhost:3000/admin');
  console.log('---');
}
bootstrap();