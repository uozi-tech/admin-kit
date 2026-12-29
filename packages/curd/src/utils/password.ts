const CHARS = '0123456789abcdefghijklmnopqrstuvwxyz!@#$%^&*()ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const DEFAULT_LENGTH = 20

/**
 * 生成随机密码，默认 20 位；maxlength 更小时以它为准，结果不会超过输入框的长度上限。
 */
export function generatePassword(maxlength?: number): string {
  const length = Math.min(DEFAULT_LENGTH, maxlength || DEFAULT_LENGTH)
  // 丢弃落在最后一段不完整区间里的字节，否则排在前面的字符出现得更多
  const limit = 256 - 256 % CHARS.length

  let password = ''
  while (password.length < length) {
    for (const byte of crypto.getRandomValues(new Uint8Array(length))) {
      if (byte < limit && password.length < length)
        password += CHARS[byte % CHARS.length]
    }
  }

  return password
}
