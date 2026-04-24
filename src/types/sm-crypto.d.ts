declare module 'sm-crypto' {
  export interface SM2KeyPair {
    privateKey: string
    publicKey: string
  }

  export interface SM2SignatureOptions {
    hash?: boolean
    der?: boolean
    publicKey?: string
    userId?: string
    pointPool?: any[]
  }

  export interface SM2VerifyOptions {
    hash?: boolean
    der?: boolean
    userId?: string
  }

  export interface SM4EncryptOptions {
    mode?: 'ecb' | 'cbc'
    padding?: 'pkcs7' | 'pkcs5' | 'none'
    output?: 'string' | 'array'
    iv?: string
  }

  export interface SM4DecryptOptions {
    mode?: 'ecb' | 'cbc'
    padding?: 'pkcs7' | 'pkcs5' | 'none'
    input?: 'string' | 'array'
    iv?: string
  }

  export interface SM2Module {
    generateKeyPairHex: (rand?: string | number | any) => SM2KeyPair
    compressPublicKeyHex: (publicKey: string) => string
    comparePublicKeyHex: (key1: string, key2: string) => boolean
    verifyPublicKey: (publicKey: string) => boolean
    getPublicKeyFromPrivateKey: (privateKey: string) => string
    getPoint: () => any
    doEncrypt: (msg: string | number[], publicKey: string, cipherMode?: number) => string
    doDecrypt: (cipherText: string | number[], privateKey: string, cipherMode?: number, options?: { output?: 'string' | 'array' }) => string | number[]
    doSignature: (msg: string, privateKey: string, options?: SM2SignatureOptions) => string
    doVerifySignature: (msg: string, signValue: string, publicKey: string, options?: SM2VerifyOptions) => boolean
  }

  export interface SM4Module {
    encrypt: (msg: string | number[], key: string, options?: SM4EncryptOptions) => string | number[]
    decrypt: (cipherText: string | number[], key: string, options?: SM4DecryptOptions) => string | number[]
  }

  export interface SM3Module {
    (msg: string, options?: { key?: string }): string
  }

  export const sm2: SM2Module
  export const sm4: SM4Module
  export const sm3: SM3Module

  export default { sm2, sm3, sm4 }
}
