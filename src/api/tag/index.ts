import Abstract from '@/core/request/http'

/**
 * @description 标签接口
 */
class TagClass extends Abstract {
  /**
     * 获取全部标签
     */
  getAllTag() {
    return this.fetchGet({
      url: '/getAllTag'
    })
  }
}

let instance
export default (function() {
  if (instance) {
    return instance
  }
  instance = new TagClass()
  return instance
})()
