import assert from "node:assert"
import { describe, it} from "node:test"

import especeController from "../../api/controller/especeController.mjs"
import EspeceModel from "../../api/model/especeModel.mjs"


describe("findListFilters Controller Tests", function () {

    it("CT1 All report types", async () => {

        const tab = EspeceModel.TYPES
        
        const res =  especeController.findListFilters()
        assert.deepEqual(res, tab)
        
    })
})