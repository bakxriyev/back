import { 
    Table, 
    Model, 
    Column, 
    DataType,  
  } from 'sequelize-typescript';
  
  @Table({ tableName: 'usercha', timestamps: true })
  export class User extends Model {

    @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
    id: number;

    @Column({ type: DataType.STRING, allowNull: true })
    full_name: string;

    @Column({ type: DataType.BIGINT, allowNull: false })
    phone_number?: string;
  }
  