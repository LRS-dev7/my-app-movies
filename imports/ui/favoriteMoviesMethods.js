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
    }
})
