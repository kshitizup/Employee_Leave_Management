package controllers;

import play.Application;
import play.GlobalSettings;
import services.impl.LeaveBalanceResetServiceImpl;

public class Global extends GlobalSettings {

    @Override
    public void onStart(Application app) {
        super.onStart(app);

        // Retrieve the leave balance reset service and schedule the yearly reset
        LeaveBalanceResetServiceImpl leaveBalanceResetService = app.injector().instanceOf(LeaveBalanceResetServiceImpl.class);
        leaveBalanceResetService.scheduleYearlyLeaveBalanceReset();
    }

    @Override
    public void onStop(Application app) {
        super.onStop(app);
        // You can add logic to shut down resources if necessary, but the executor should be handled properly
    }
}
