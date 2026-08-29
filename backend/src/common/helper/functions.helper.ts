export function generateOTP(n) {
    let otp = '';
    const digits = '0123456789';

    for (let i = 0; i < n; i++) {
        otp += digits[Math.floor(Math.random() * digits.length)];
    }

    return otp;
}



export function getFileSize(stringLength: number): number {
  return stringLength / 1000
  // const sizeInBytes = 4 * Math.ceil((stringLength / 3)) * 0.5624896334383812;
  // return sizeInBytes / 1000; // size in kb

}
