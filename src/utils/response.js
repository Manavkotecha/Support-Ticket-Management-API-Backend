exports.success = (res, message, data = null, status = 200) => {
    return res.status(status).json({ error: false, message, data });
};

exports.error = (res, message, status = 400) => {
    return res.status(status).json({ error: true, message, data: null });
};
