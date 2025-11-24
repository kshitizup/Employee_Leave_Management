package services.impl;

import com.avaje.ebean.Ebean;
import com.smartcoin.db.services.ModelServiceImpl;
import models.LeaveBalance;
import play.libs.concurrent.HttpExecutionContext;
import services.LeaveBalanceResetService;

import javax.inject.Inject;
import java.util.List;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;

public class LeaveBalanceResetServiceImpl extends ModelServiceImpl<Long, LeaveBalance> implements LeaveBalanceResetService {

    private final HttpExecutionContext ec;

    @Inject
    public LeaveBalanceResetServiceImpl(HttpExecutionContext ec) {
        this.ec = ec;
    }

    // Reset leave balances for all employees at the start of each year
    @Override
    public void resetUsedLeavesForNewYear() {
        List<LeaveBalance> leaveBalances = Ebean.find(LeaveBalance.class).findList();

        for (LeaveBalance balance : leaveBalances) {
            balance.setUsedLeaves(0); // Reset the used leaves to 0
            balance.update(); // Update the record in the database
        }

        System.out.println("Leave balances have been reset for the new year.");
    }

    // Schedule the yearly leave balance reset
    @Override
    public void scheduleYearlyLeaveBalanceReset() {
        long delay = getTimeUntilNextYear(); // Calculate delay until next year

        Executors.newSingleThreadScheduledExecutor().schedule(() -> {
            resetUsedLeavesForNewYear(); // Reset the leave balances
            // Optionally reschedule for next year if you want this to be repeated yearly.
            scheduleYearlyLeaveBalanceReset(); // Reschedule for next year
        }, delay, TimeUnit.MILLISECONDS); // Schedule to run after calculated delay
    }

    // Calculate the time remaining until January 1st, 12:00 AM of the next year
    private long getTimeUntilNextYear() {
        java.time.LocalDateTime now = java.time.LocalDateTime.now();
        java.time.LocalDateTime nextYear = java.time.LocalDateTime.of(now.getYear() + 1, 1, 1, 0, 0, 0, 0);
        return java.time.Duration.between(now, nextYear).toMillis();
    }
}
