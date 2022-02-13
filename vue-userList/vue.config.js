const isProd = process.env.NODE_ENV === 'production' // 表示当前环境是生产环境
module.exports = {
  publicPath: '/',
  outputDir: 'dist',
  assetsDir: 'static',
  lintOnSave: process.env.NODE_ENV === 'development',
  productionSourceMap: false,
  devServer: {
    // port: port,
    open: true,
    overlay: {
      warnings: false,
      errors: true
    },
    // 代理选项
    // 可以有多个代理选项
    proxy: {
      // key表示如果一旦请求地址和它吻合 ，就会触发代理，代理的信息 在对象 value
      '/api': {
        target: 'http://localhost:8089', // 要代理的目标地址
        changeOrigin: true, // 是否跨域
        // localhost:8888/api/user => 触发代理 =>
        //  http://www.baidu.com/user  想要这种
        //  http://www.baidu.com/api/user  下面是目前的
        // pathRewrite: {
        //   '^/api': '' // 相当于将跨域代理之后的地址进行再次替换 就可以将 /api去掉
        // }
      }               
    }
  },
  // vue.config.js是配置文件 它是基于webpack深度定制的配置文件  但是 有些内容不是特别一样
  chainWebpack:config=>{
    //发布模式
    config.when(process.env.NODE_ENV === 'production',config=>{
        //entry找到默认的打包入口，调用clear则是删除默认的打包入口
        //add添加新的打包入口
        config.entry('app').clear().add('./src/main-prod.js')
          //使用externals设置排除项
          config.set('externals',{
            vue:'Vue',  
            'element-ui': 'ELEMENT',
            vant:'vant' 
        })
         //使用插件
         config.plugin('html').tap(args=>{
          //添加参数isProd
          args[0].isProd = true
          return args
      })
    })
    //开发模式
    config.when(process.env.NODE_ENV === 'development',config=>{
        config.entry('app').clear().add('./src/main.js')
         //使用插件
         config.plugin('html').tap(args=>{
          //添加参数isProd
          args[0].isProd = false
          return args
      })
    })
  }
}
