import { Controller, UseInterceptors, UploadedFile, UploadedFiles, Get, Post, Res, Req, Body, Query } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
// 文件上传  https://docs.nestjs.cn/9/techniques?id=%e6%96%87%e4%bb%b6%e4%b8%8a%e4%bc%a0
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express'
import { Express, Response, Request } from 'express'
// 生成唯一标识符
import * as nuid from 'nuid';
import * as fs from 'fs';
// 返回文件流 https://docs.nestjs.cn/9/techniques?id=%e6%b5%81%e5%a4%84%e7%90%86%e6%96%87%e4%bb%b6
import { createReadStream } from 'fs';
import { join } from 'path';

import { ApiTags, ApiQuery, ApiBody, ApiConsumes, ApiOperation, ApiCreatedResponse } from '@nestjs/swagger';
import { file } from './file.outside';
import { ensureDirectoryExists } from '../utils';
import { url } from 'inspector';

// 解析文件扩展名
const mime = require('mime-types');
@Controller('file')
export class FileController {
  constructor(
    // 依赖注入表文件，别名fileModel 此表已挂载到app.module.ts文件内
    @InjectModel('file') private readonly fileModel,
  ) { }

  // 文件上传
  @Post('upload') // 请求路径 /file/upload
  // Swagger标签
  @ApiTags('公共文件服务')
  // 文档声明请求参数格式类型
  @ApiConsumes('multipart/form-data')
  // 设置文档请求体
  @ApiBody({
    description: '上传文件',
    type: 'multipart/form-data',
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  })

  @UseInterceptors(FileInterceptor('file'))
  async uploadFile(@UploadedFile() file, @Req() req: Request, @Body() body) {
    console.log(file, 'filefilefilefilefile');

    // 尝试解码文件名
    let originalName = '';

    // 判断文件名编码是否是 ISO-8859-1，如果是则解码为 UTF-8
    const originalNameBuffer = Buffer.from(file.originalname, 'latin1');
    if (originalNameBuffer.toString('latin1') != file.originalname) {
      originalName = file.originalname;
    } else {
      originalName = Buffer.from(file.originalname, 'latin1').toString('utf8'); // 使 ISO-8859-1 编码 - 变为 utf-8 编码
    }
    // 设置文件的唯一文件名
    const uniqueSuffix = `${nuid.next()}.${file.mimetype.split('/')[1]}`;

    // 确保 uploads 目录存在 - 如果不存在则自动创建
    const uploadDir = './uploads';
    ensureDirectoryExists(uploadDir);

    // uploads 文件夹不会上传到 git 仓库中
    const filePath = './uploads/' + uniqueSuffix;

    // 存储文件 `query` 是 `Express` 中的一个对象，用于存储请求的查询参数。
    // 例如，如果请求的 URL 是 `/users?name=John&age=30`，那么 `query` 对象将包含 `name` 和 `age` 属性，分别对应 `John` 和 `30`。
    fs.writeFileSync(filePath, file.buffer);

    const params = {
      id_data: body.id_data ? body.id_data : null,
      fileName: uniqueSuffix,
      fileOriginalName: originalName || file.originalname,
      url: `${req.protocol}://${req.get('host')}/file/blobFile?fileName=${uniqueSuffix}`
    }
    // create 插入一条数据，直接将接收到的body参数插入
    const data = await this.fileModel.create(params)
    return { code: 200, data: data, message: "上传成功" }

  }

  @Post('uploads')
  @ApiTags('公共文件服务')
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    description: '上传多个文件',
    type: 'multipart/form-data',
    schema: {
      type: 'object',
      properties: {
        files: {
          type: 'array',
          items: {
            type: 'string',
            format: 'binary',
          },
        },
      },
    },
  })
  
  @UseInterceptors(FilesInterceptor('files')) // 修改为FilesInterceptor并指定字段名
  async uploadFiles(@UploadedFiles() files, @Req() req: Request, @Body() body) {
    console.log(files, '上传的文件列表');

    const uploadResults = [];

    // 遍历所有上传的文件
    for (const file of files) {
      // 文件名解码逻辑保持不变
      let originalName = '';
      const originalNameBuffer = Buffer.from(file.originalname, 'latin1');
      if (originalNameBuffer.toString('latin1') != file.originalname) {
        originalName = file.originalname;
      } else {
        originalName = Buffer.from(file.originalname, 'latin1').toString('utf8');
      }

      const uniqueSuffix = `${nuid.next()}.${file.mimetype.split('/')[1]}`;
      const uploadDir = './uploads';
      ensureDirectoryExists(uploadDir);
      const filePath = './uploads/' + uniqueSuffix;

      fs.writeFileSync(filePath, file.buffer);

      const params = {
        id_data: body.id_data ? body.id_data : null,
        fileName: uniqueSuffix,
        fileOriginalName: originalName || file.originalname,
        url: `${req.protocol}://${req.get('host')}/file/blobFile?fileName=${uniqueSuffix}`
      };

      const data = await this.fileModel.create(params);
      uploadResults.push(data);
    }

    return {
      code: 200,
      data: uploadResults,
      message: `成功上传${uploadResults.length}个文件`
    };
  }

  // 返回文件
  @Get('blobFile') // 请求路径 /file/blobFile
  // Swagger标签
  @ApiTags('公共文件服务')
  @ApiQuery({ name: 'fileName' })
  async getFile(@Res() res: Response, @Query() query) {
    // 获取文件真实文件名
    console.log(query.fileName);
    
    const data = await this.fileModel.find({ fileName: query.fileName })
    // if (true) {
      // 获取文件位置
      const filePath = join(process.cwd(), `uploads/${query.fileName}`);
      console.log(filePath);
      
      // 创建可读流
      const stream = createReadStream(filePath);
      // 解析文件类型
      const mimeType = mime.lookup(filePath) || 'application/octet-stream';
      // 声明类型
      res.setHeader('Content-Type', 'application/octet-stream');
      res.setHeader('Content-Type', mimeType);
      // 设置下载的文件名
      res.setHeader('Content-Disposition', `attachment; filename="${encodeURIComponent(`${data[0].fileOriginalName}`)}"`);
      // 将读取的结果以管道pipe流的方式返回
      stream.pipe(res);
    // } 
  }
}
