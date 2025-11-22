import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../lib/sequelize";

interface UserAttributes {
  id: number;
  name: string;
  email: string;
  mobileNo?: string | null;
  passwordHash: string;
  type: "admin" | "user";
  image?: string | null;
}

interface UserCreationAttributes extends Optional<UserAttributes, "id"> {}

class User extends Model<UserAttributes, UserCreationAttributes> {
  declare id: number;
  declare name: string;
  declare email: string;
  declare mobileNo: string | null;
  declare passwordHash: string;
  declare type: "admin" | "user";
  declare image: string | null;
  declare readonly created_at: Date;
}

User.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING(100), allowNull: false },
    email: { type: DataTypes.STRING(255), allowNull: false, unique: true },
    mobileNo: { type: DataTypes.STRING(20), allowNull: true, unique: true },
    passwordHash: { type: DataTypes.STRING(255), allowNull: false },
    type: { type: DataTypes.ENUM("admin", "user"), defaultValue: "user" },
    image: { type: DataTypes.STRING, allowNull: true },
  },
  {
    sequelize,
    tableName: "users",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: false,
  }
);

export default User;
