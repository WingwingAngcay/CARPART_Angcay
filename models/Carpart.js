Module.exports = (sequelize, Datatypes) => {
    const User = sequelize.define("carpart", {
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
    carpart.associate = (models) => {
        carpart.hasMany(models.Order, { foreignKey: "carpart"});
    };
    return carpart;
};