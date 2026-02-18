import {Meteor} from 'meteor/meteor'

Meteor.methods({
    async getMovies() {
        const token = Meteor.settings.private.TMDB_API_KEY;
        const options = {
            method: 'GET',
            headers: {
                accept: 'application/json',
                Authorization: `Bearer ${token}`,
            }
        };

        try{
            const res = await fetch('https://api.themoviedb.org/3/movie/popular?language=en-US&page=1', options)

            return res.json()
        }
        catch(err) {
            return err;
        }


    }
})
