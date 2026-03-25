import assert from "node:assert"
import { describe, it} from "node:test"

import signalementController from "../../api/controller/signalementController.mjs"
import signalementModel from '../../api/model/signalementModel.mjs';


describe("findAllRepors Controller Tests", function () {

    it("CT1 All report types", async () => {

        const tab = signalementModel.TYPES
        
        const res =  signalementController.findAllReportTypes()
        assert.deepEqual(res, tab)
        
    })
})