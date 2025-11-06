Module.exports = (sequelize, Datatypes) => {
    const User = sequelize.define("inventory", {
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
    inventory.associate = (models) => {
        inventory.hasMany(models.Order, { foreignKey: "inventory"});
    };
    return inventory;
};