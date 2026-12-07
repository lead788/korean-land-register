'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	requestLandRegister: { path: "/rest/req_land_register", method: "POST" },
	getLandRegister: { path: "/rest/get_land_register", method: "POST" },
};

/** 토지대장 조회 요청 */
function requestLandRegister(input, options) {
	return request(OPS.requestLandRegister, input, options);
}

/** 토지대장 결과 조회 */
function getLandRegister(input, options) {
	return request(OPS.getLandRegister, input, options);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForLandRegister(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getLandRegister({ transactionId: id }, opts);
	}, opts);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		requestLandRegister: bind(requestLandRegister),
		getLandRegister: bind(getLandRegister),
		waitForLandRegister: function (id, options) { return waitForLandRegister(id, Object.assign({}, base, options)); },
	};
}

module.exports = requestLandRegister;
module.exports.default = requestLandRegister;
Object.assign(module.exports, { requestLandRegister, getLandRegister, waitForLandRegister, createClient, ApickError });
