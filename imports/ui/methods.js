import {Meteor} from 'meteor/meteor'

export const methodCall = (methodName, ...args) => {
    return new Promise((resolve, reject) => {
        Meteor.call(methodName, ...args, (err, data) => {
            if (err)
                reject(err);
            else
                resolve(data);
        });
    })
}
