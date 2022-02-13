// 信息修改
import home from '@/views/home';
export default {
  path: '/userssionList',
  username: 'userssion',
  component: home,
  children: [
    {
      path: '',
      component: () => import('@/views/userssion/index'),meta: { title: '信息修改', icon: 'el-icon-s-order' },
    },
  ],
};