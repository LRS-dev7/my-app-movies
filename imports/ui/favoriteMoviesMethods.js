import {Meteor} from 'meteor/meteor'
import {collectionFavorites} from "../../collections/collectionFavorites";

Meteor.methods({
    async addFavorite(favorite) {
        try {
            const find = await collectionFavorites.findOneAsync({id: favorite.id});
            if (find)
                throw new Meteor.Error('Favorite not found');

            return await collectionFavorites.insertAsync(favorite);
        }
        catch (error) {
            console.log("erro na busca");
            throw error;
        }
    },

    async findFavoriteMovies() {
        try {
            const find = await collectionFavorites.find().fetch();
            if (!find)
                throw new Meteor.Error('Favorite not found');

            return find
        }
        catch (error) {
            console.log("erro na busca" + error);
            throw error;
        }
    },

    async removeFavorite(favorite) {
        try{
            const remove = await collectionFavorites.removeAsync(favorite._id);
            if (!remove)
                throw new Meteor.Error('Favorite not removido');

            return remove
        }
        catch (error) {
            console.log("erro na busca" + error);
            throw error
        }
    }
})
