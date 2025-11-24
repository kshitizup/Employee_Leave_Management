package services.impl;

import com.avaje.ebean.Ebean;
import com.smartcoin.db.services.ModelServiceImpl;
import models.LeavePolicy;
import models.Office;
import services.LeavePolicyService;

import java.util.Collections;
import java.util.List;

public class LeavePolicyServiceImpl extends ModelServiceImpl<Long, LeavePolicy> implements LeavePolicyService {

    @Override
    public LeavePolicy createLeavePolicy(String name, int totalLeaves,Long officeId) {
        LeavePolicy policy = new LeavePolicy();
        policy.setName(name);
        policy.setTotalLeaves(totalLeaves);
        Office office = Ebean.find(Office.class, officeId);
        if (office != null) {
            policy.setOffice(office);
        }
        policy.save();
        return policy;
    }
    @Override
    public void deleteById(Long id) {
        LeavePolicy policy = findById(id);
        if (policy != null) {
            policy.delete();
        }
    }

    @Override
    public List<LeavePolicy> findAll() {
        return getFinder().all();
    }
    @Override
    public List<LeavePolicy> findByOfficeId(Long officeId) {
        return LeavePolicy.find.query().where().eq("office.id", officeId).findList();
    }


}