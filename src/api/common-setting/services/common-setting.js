'use strict';

/**
 * common-setting service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::common-setting.common-setting');
