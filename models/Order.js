Module.exports = (sequelize, Datatypes) => {
    const User = sequelize.define("order", {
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
    order.associate = (models) => {
        order.hasMany(models.Order, { foreignKey: "order"});
    };
    return order;
};