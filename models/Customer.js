Module.exports = (sequelize, Datatypes) => {
    const User = sequelize.define("customer", {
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
    customer.associate = (models) => {
        customer.hasMany(models.Order, { foreignKey: "customer"});
    };
    return customer;
};