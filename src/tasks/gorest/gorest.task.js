class GoRestTask {

    static async createUser(payload) {

        return await request.post(
            "/users",
            {
                data: payload,
                headers: {
                    Authorization: `Bearer ${process.env.GOREST_TOKEN}`
                }
            }
        );
    }

    static async getUser(userId) {

        return await request.get(
            `/users/${userId}`,
            {
                headers: {
                    Authorization: `Bearer ${process.env.GOREST_TOKEN}`
                }
            }
        );
    }

    static async updateUser(userId, payload) {

        return await request.put(
            `/users/${userId}`,
            {
                data: payload,
                headers: {
                    Authorization: `Bearer ${process.env.GOREST_TOKEN}`
                }
            }
        );
    }

}