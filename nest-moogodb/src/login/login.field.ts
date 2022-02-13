import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
export type CatDocument = Cat & Document;
@Schema()
export class Cat extends Document {
  @Prop()
  name: string;
  
  // 限制必填字段
  // 用户名
  @Prop()
  username: string;

  // 密码
  @Prop()
  password: string;

  // 身份标识 0 游客  1管理员
  @Prop()
  userSession: string;

  // 默认字段
  // token标识
  @Prop({ default:'' })
  tokens:string
  
  // 操作人
  @Prop({ default:'' })
  anyname:string

  // 创建时间
  @Prop({default:''})
  startTime: number;
  
  // 修改时间
  @Prop({default:''})
  lastTime: number;
}

export const login = SchemaFactory.createForClass(Cat);