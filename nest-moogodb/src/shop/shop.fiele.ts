
// 数据库表文件
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type CatDocument = shopName & Document;

@Schema()
export class shopName extends Document {
  @Prop()
  name: string;
  
  // 用户名
  @Prop() // 默认值
  username: string;

  // 手机号
  @Prop()
  phone: string;

  // 邮箱
  @Prop()
  mailbox: string;

  // 商品名称
  @Prop()
  shopName: string;

  // 创建时间
  @Prop({default:''})
  startTime: number;

  // 修改时间
  @Prop({default:''})
  lastTime: number;

  // 商品描述
  @Prop({default:''})
  textHtml: string;
  
  // 操作人
  @Prop({ default:'' })
  anyname:string
}

export const shop = SchemaFactory.createForClass(shopName);