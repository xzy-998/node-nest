const utils = require('utility');//md5加密

export const phones=(value: string)=> {
  var reg = /^1[3|4|5|7|8][0-9]\d{8}$/
  return reg.test(value)
}

export const emails=(value: string)=> {
  var reg = /^([a-zA-Z0-9._-])+@([a-zA-Z0-9_-])+((.[a-zA-Z0-9_-]{2,3}){1,2})$/
  return reg.test(value)
}

  // md5加密(解密办法网上一大堆，不建议使用)
export const md5Str=(value: string)=> {
  return utils.md5(value)
}


