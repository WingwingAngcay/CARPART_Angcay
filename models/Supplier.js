Module.exports = (sequelize, Datatypes) => {
    const User = sequelize.define("supplier", {
        part_id: {
        type: DataTypes.STRING,
        allownull: false,
        },
        part_name: {
        type: DataTypes.STRING,  
        allownull: false,
        },
        category_name: {
        type: DataTypes.STRING,
        allownull: false,   
        },
        brand: {
        type: DataTypes.STRING,
        allownull: false,    
        },
        price: {
        type: DataTypes.STRING,
        allownull: false    
        }
    });
    supplier.associate = (models) => {
        supplier.hasMany(models.Order, { foreignKey: "supplier"});
    };
    return supplier;
};