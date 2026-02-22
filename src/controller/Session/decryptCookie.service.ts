//Importantions
import { jwtVerify } from 'jose';

const SessionDeCryptDatas = async (jwtCode: string) => {
  try {
    const secret = new TextEncoder().encode(
      process.env.NEXT_PUBLIC_SECRET_JOSE_SIGN_KEY
    ); // create UTF-8 Array value
    const alg = 'HS256';

    // create jwt token
    const { payload } = await jwtVerify(jwtCode, secret, {
      algorithms: [alg],
    });

    alert(payload);
    // return datas
    return payload ? payload.payload : null;
  } catch (error) {
    console.log(error);
    return null;
  }
};

export { SessionDeCryptDatas };
